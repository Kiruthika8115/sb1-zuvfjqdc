import { useState, Dispatch, SetStateAction } from 'react';
import { supabase } from '../../lib/supabase';
import { Participant } from '../../data/participantsData';
import { SessionCheckIn } from '../../data/sessionCheckInData';

export interface UseParticipantActionsProps {
  eventId?: string;
  selectedSessionId: string;
  selectedSession: SessionCheckIn | undefined;
  participants: Participant[];
  setParticipants: Dispatch<SetStateAction<Participant[]>>;
  selectedParticipant: Participant | null;
  setSelectedParticipant: Dispatch<SetStateAction<Participant | null>>;
  openRegisterModal: (participant: Participant, mode: 'register-and-check-in' | 'check-in-only', skipPayment?: boolean) => void;
  openUndoCheckInWarning: (participant: Participant) => void;
  openEventCheckInWarning: (participant: Participant) => void;
  closeRegisterModal: () => void;
  closeUndoCheckInWarning: () => void;
  closeEventCheckInWarning: () => void;
  showSuccessToast?: (message: string) => void;
}

export const useParticipantActions = ({
  eventId,
  selectedSessionId,
  selectedSession,
  participants,
  setParticipants,
  selectedParticipant,
  setSelectedParticipant,
  openRegisterModal,
  openUndoCheckInWarning,
  openEventCheckInWarning,
  closeRegisterModal,
  closeUndoCheckInWarning,
  closeEventCheckInWarning,
  showSuccessToast
}: UseParticipantActionsProps) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const updateParticipant = (participantId: string, updates: Partial<Participant>) => {
    const participant = participants.find(p => p.id === participantId);
    if (!participant) return;

    setParticipants(prev => prev.map(p =>
      p.id === participantId ? { ...p, ...updates } : p
    ));

    if (selectedParticipant?.id === participantId) {
      setSelectedParticipant({ ...participant, ...updates });
    }
  };

  const performRegisterAndCheckIn = async (
    participantId: string,
    paymentStatus: 'paid' | 'pending' = 'paid',
    paymentMode?: string,
    paymentTransactionId?: string,
    paymentNotes?: string
  ) => {
    const participant = participants.find(p => p.id === participantId);
    if (!participant || !eventId) return;

    try {
      const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      const activityData: any = {
        event_id: eventId,
        session_id: selectedSessionId,
        participant_id: participantId,
        participant_name: participant.name,
        participant_email: participant.email,
        activity_type: 'check-in',
        timestamp: new Date().toISOString()
      };

      if (paymentStatus === 'paid') {
        if (paymentMode) activityData.payment_mode = paymentMode;
        if (paymentTransactionId) activityData.payment_transaction_id = paymentTransactionId;
        if (paymentNotes) activityData.payment_notes = paymentNotes;
      }

      await supabase
        .from('session_checkin_activity')
        .insert(activityData);

      updateParticipant(participantId, {
        status: 'paid',
        paymentStatus,
        checkInTime: currentTime,
        checkOutTime: undefined,
        lastCheckInAction: 'register-and-check-in'
      });

      if (showSuccessToast) {
        showSuccessToast(`${participant.name} has been successfully checked in`);
      }
    } catch (error) {
      console.error('Error registering and checking in participant:', error);
    }
  };

  const handleRegisterConfirm = async (
    participant: Participant,
    paymentOption: 'pay-later' | 'mark-as-paid',
    paymentMode?: string,
    paymentNotes?: string,
    paymentTransactionId?: string,
    mode?: 'register-and-check-in' | 'check-in-only'
  ) => {
    if (!participant || !eventId) return;

    const paymentStatus = paymentOption === 'mark-as-paid' ? 'paid' : 'pending';

    if (mode === 'check-in-only') {
      const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      const activityData: any = {
        event_id: eventId,
        session_id: selectedSessionId,
        participant_id: participant.id,
        participant_name: participant.name,
        participant_email: participant.email,
        activity_type: 'check-in',
        timestamp: new Date().toISOString()
      };

      if (paymentOption === 'mark-as-paid') {
        if (paymentMode) activityData.payment_mode = paymentMode;
        if (paymentTransactionId) activityData.payment_transaction_id = paymentTransactionId;
        if (paymentNotes) activityData.payment_notes = paymentNotes;
      }

      await supabase
        .from('session_checkin_activity')
        .insert(activityData);

      updateParticipant(participant.id, {
        checkInTime: currentTime,
        checkOutTime: undefined,
        paymentStatus,
        lastCheckInAction: 'check-in-only'
      });

      if (showSuccessToast) {
        showSuccessToast(`${participant.name} has been successfully checked in`);
      }

      closeRegisterModal();
    } else {
      await performRegisterAndCheckIn(
        participant.id,
        paymentStatus,
        paymentOption === 'mark-as-paid' ? paymentMode : undefined,
        paymentOption === 'mark-as-paid' ? paymentTransactionId : undefined,
        paymentOption === 'mark-as-paid' ? paymentNotes : undefined
      );
    }
  };

  const performUndoCheckIn = async (participantId: string) => {
    const participant = participants.find(p => p.id === participantId);
    if (!participant || !eventId) return;

    try {
      const { data: latestCheckIn } = await supabase
        .from('session_checkin_activity')
        .select('id')
        .eq('event_id', eventId)
        .eq('session_id', selectedSessionId)
        .eq('participant_id', participantId)
        .eq('activity_type', 'check-in')
        .order('timestamp', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (latestCheckIn) {
        await supabase
          .from('session_checkin_activity')
          .delete()
          .eq('id', latestCheckIn.id);
      }

      const { data: remainingActivities } = await supabase
        .from('session_checkin_activity')
        .select('activity_type, timestamp')
        .eq('event_id', eventId)
        .eq('session_id', selectedSessionId)
        .eq('participant_id', participantId)
        .order('timestamp', { ascending: false });

      let newCheckInTime: string | undefined = undefined;
      let newCheckOutTime: string | undefined = undefined;

      if (remainingActivities && remainingActivities.length > 0) {
        const latestActivity = remainingActivities[0];

        if (latestActivity.activity_type === 'check-out') {
          const latestCheckInBeforeCheckOut = remainingActivities.find(
            activity => activity.activity_type === 'check-in'
          );

          if (latestCheckInBeforeCheckOut) {
            newCheckInTime = new Date(latestCheckInBeforeCheckOut.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
          }
          newCheckOutTime = new Date(latestActivity.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        } else if (latestActivity.activity_type === 'check-in') {
          newCheckInTime = new Date(latestActivity.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        }
      }

      updateParticipant(participantId, {
        checkInTime: newCheckInTime,
        checkOutTime: newCheckOutTime,
        lastCheckInAction: undefined
      });

      const participantName = participant?.name || 'Participant';
      if (showSuccessToast) {
        showSuccessToast(`Check-in for ${participantName} has been successfully undone`);
      }
    } catch (error) {
      console.error('Error undoing check-in:', error);
    }
  };

  const handleUndoCheckInConfirm = async (participant: Participant) => {
    if (!participant) return;

    closeUndoCheckInWarning();
    await performUndoCheckIn(participant.id);
  };

  const handleEventCheckInConfirm = async (participant: Participant) => {
    if (!participant) return;

    try {
      const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      await supabase
        .from('session_checkin_activity')
        .insert({
          event_id: eventId,
          session_id: selectedSessionId,
          participant_id: participant.id,
          participant_name: participant.name,
          participant_email: participant.email,
          activity_type: 'check-in',
          timestamp: new Date().toISOString()
        });

      updateParticipant(participant.id, {
        status: 'event-in',
        checkInTime: currentTime,
        checkOutTime: undefined,
        lastCheckInAction: 'check-in-only'
      });

      if (showSuccessToast) {
        showSuccessToast(`${participant.name} has been successfully checked in`);
      }

      closeEventCheckInWarning();
    } catch (error) {
      console.error('Error checking in participant:', error);
    }
  };

  const handleParticipantAction = async (participantId: string, action: string) => {
    if (action === 'view-profile') {
      const participant = participants.find(p => p.id === participantId);
      if (participant) {
        setSelectedParticipant(participant);
      }
      return;
    }

    const participant = participants.find(p => p.id === participantId);
    if (!participant || !eventId) return;

    if (action === 'register-and-check-in') {
      const isPaidSession = selectedSession && selectedSession.registrationPrice && selectedSession.registrationPrice > 0;
      const hasTicketPending = participant.ticketPendingAmount && participant.ticketPendingAmount > 0;
      const isFreeSession = selectedSession && selectedSession.registrationRequired && (!selectedSession.registrationPrice || selectedSession.registrationPrice === 0);

      if (isPaidSession) {
        openRegisterModal(participant, 'register-and-check-in', false);
        return;
      }

      if (isFreeSession && hasTicketPending) {
        openRegisterModal(participant, 'register-and-check-in', true);
        return;
      }

      await performRegisterAndCheckIn(participantId);
      return;
    }

    try {
      const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      if (action === 'check-in') {
        const isCheckedIntoEvent = participant.status === 'event-in';
        const needsEventCheckInWarning = ['1', '10'].includes(participant.id);

        if (!isCheckedIntoEvent && needsEventCheckInWarning) {
          openEventCheckInWarning(participant);
          return;
        }

        const isPaidSession = selectedSession && selectedSession.registrationPrice && selectedSession.registrationPrice > 0;
        const hasSessionPaymentPending = participant.paymentStatus === 'pending';
        const hasTicketPending = participant.ticketPendingAmount && participant.ticketPendingAmount > 0;

        const isNoRegistrationSession = selectedSession && !selectedSession.registrationRequired;
        const isFreeSession = selectedSession && selectedSession.registrationRequired && (!selectedSession.registrationPrice || selectedSession.registrationPrice === 0);

        if (hasTicketPending && (isNoRegistrationSession || isFreeSession)) {
          openRegisterModal(participant, 'check-in-only', true);
          return;
        }

        if (isPaidSession && (hasSessionPaymentPending || hasTicketPending)) {
          openRegisterModal(participant, 'check-in-only', false);
          return;
        }

        await supabase
          .from('session_checkin_activity')
          .insert({
            event_id: eventId,
            session_id: selectedSessionId,
            participant_id: participantId,
            participant_name: participant.name,
            participant_email: participant.email,
            activity_type: 'check-in',
            timestamp: new Date().toISOString()
          });

        updateParticipant(participantId, {
          checkInTime: currentTime,
          checkOutTime: undefined,
          lastCheckInAction: 'check-in-only'
        });

        if (showSuccessToast) {
          showSuccessToast(`${participant.name} has been successfully checked in`);
        }
      } else if (action === 'check-out') {
        await supabase
          .from('session_checkin_activity')
          .insert({
            event_id: eventId,
            session_id: selectedSessionId,
            participant_id: participantId,
            participant_name: participant.name,
            participant_email: participant.email,
            activity_type: 'check-out',
            timestamp: new Date().toISOString()
          });

        updateParticipant(participantId, {
          checkOutTime: currentTime
        });

        if (showSuccessToast) {
          showSuccessToast(`${participant.name} has been successfully checked out`);
        }
      } else if (action === 'undo-check-in') {
        const { data: recentCheckIn } = await supabase
          .from('session_checkin_activity')
          .select('payment_mode, payment_transaction_id, payment_notes')
          .eq('event_id', eventId)
          .eq('session_id', selectedSessionId)
          .eq('participant_id', participantId)
          .eq('activity_type', 'check-in')
          .order('timestamp', { ascending: false })
          .limit(1)
          .maybeSingle();

        const hasPaymentInfo = recentCheckIn && (
          recentCheckIn.payment_mode ||
          recentCheckIn.payment_transaction_id ||
          recentCheckIn.payment_notes
        );

        if (hasPaymentInfo) {
          openUndoCheckInWarning(participant);
          return;
        }

        await performUndoCheckIn(participantId);
      }
    } catch (error) {
      console.error('Error handling participant action:', error);
    }
  };

  return {
    isProcessing,
    handleParticipantAction,
    handleRegisterConfirm,
    handleUndoCheckInConfirm,
    handleEventCheckInConfirm
  };
};
