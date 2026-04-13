import { useState, useEffect } from 'react';
import { Participant, mockParticipants } from '../data/participantsData';
import { sessionCheckIns } from '../data/sessionCheckInData';
import { useSessionCheckInSettings } from './session-check-in/useSessionCheckInSettings';
import { useCheckInModals } from './session-check-in/useCheckInModals';
import { useParticipantFiltering } from './session-check-in/useParticipantFiltering';
import { useParticipantActions } from './session-check-in/useParticipantActions';

type CheckInType = 'event' | 'session' | 'zone';

export interface UseSessionCheckInProps {
  eventId?: string;
  sessionId?: string;
  showSuccessToast?: (message: string) => void;
}

export const useSessionCheckIn = ({ eventId, sessionId, showSuccessToast }: UseSessionCheckInProps) => {
  const [showSessionDropdown, setShowSessionDropdown] = useState(false);
  const [selectedSessionId, setSelectedSessionId] = useState(sessionId || 'session-1');
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
  const [checkInType, setCheckInType] = useState<CheckInType>('session');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [participants, setParticipants] = useState<Participant[]>(mockParticipants);

  useEffect(() => {
    if (sessionId) {
      setSelectedSessionId(sessionId);
    }
  }, [sessionId]);

  const selectedSession = sessionCheckIns.find(s => s.id === selectedSessionId);

  const settings = useSessionCheckInSettings({ eventId });

  const modals = useCheckInModals();

  const filtering = useParticipantFiltering({
    participants,
    selectedSession
  });

  const actions = useParticipantActions({
    eventId,
    selectedSessionId,
    selectedSession,
    participants,
    setParticipants,
    selectedParticipant,
    setSelectedParticipant,
    openRegisterModal: modals.registerModal.open,
    openUndoCheckInWarning: modals.undoWarningModal.open,
    openEventCheckInWarning: modals.eventCheckInWarningModal.open,
    closeRegisterModal: modals.registerModal.close,
    closeUndoCheckInWarning: modals.undoWarningModal.close,
    closeEventCheckInWarning: modals.eventCheckInWarningModal.close,
    showSuccessToast
  });

  const handleRegisterConfirm = async (
    paymentOption: 'pay-later' | 'mark-as-paid',
    paymentMode?: string,
    paymentNotes?: string,
    paymentTransactionId?: string
  ) => {
    if (!modals.registerModal.participant) return;

    await actions.handleRegisterConfirm(
      modals.registerModal.participant,
      paymentOption,
      paymentMode,
      paymentNotes,
      paymentTransactionId,
      modals.registerModal.mode
    );

    if (modals.registerNewAttendeeModal.isOpen) {
      modals.registerNewAttendeeModal.close();
    }
  };

  const handleUndoCheckInConfirm = async () => {
    if (!modals.undoWarningModal.participant) return;
    await actions.handleUndoCheckInConfirm(modals.undoWarningModal.participant);
  };

  const handleUndoCheckInCancel = () => {
    modals.undoWarningModal.close();
  };

  const handleEventCheckInConfirm = async () => {
    if (!modals.eventCheckInWarningModal.participant) return;
    await actions.handleEventCheckInConfirm(modals.eventCheckInWarningModal.participant);
  };

  const handleEventCheckInCancel = () => {
    modals.eventCheckInWarningModal.close();
  };

  const handleRegisterNewAttendeeSelect = (participant: Participant) => {
    actions.handleParticipantAction(participant.id, 'register-and-check-in');
  };

  return {
    searchQuery: filtering.searchQuery,
    setSearchQuery: filtering.setSearchQuery,
    selectedStat: filtering.selectedStat,
    setSelectedStat: filtering.setSelectedStat,
    showSessionDropdown,
    setShowSessionDropdown,
    selectedSessionId,
    setSelectedSessionId,
    selectedParticipant,
    setSelectedParticipant,
    showRestrictedTicketHolders: filtering.showRestrictedTicketHolders,
    setShowRestrictedTicketHolders: filtering.setShowRestrictedTicketHolders,
    checkOutEnabled: settings.checkOutEnabled,
    allowMultipleEntry: settings.allowMultipleEntry,
    isLoadingSettings: settings.isLoadingSettings,
    showRegisterModal: modals.registerModal.isOpen,
    setShowRegisterModal: (open: boolean) => open ? {} : modals.registerModal.close(),
    participantToRegister: modals.registerModal.participant,
    setParticipantToRegister: () => {},
    modalMode: modals.registerModal.mode,
    skipPaymentOptions: modals.registerModal.skipPaymentOptions,
    setModalMode: modals.registerModal.setMode,
    showSettingsSlidePane: modals.settingsModal.isOpen,
    setShowSettingsSlidePane: (open: boolean) => open ? modals.settingsModal.open() : modals.settingsModal.close(),
    checkInType,
    setCheckInType,
    showTypeDropdown,
    setShowTypeDropdown,
    showUndoCheckInWarning: modals.undoWarningModal.isOpen,
    setShowUndoCheckInWarning: (open: boolean) => open ? {} : modals.undoWarningModal.close(),
    participantToUndo: modals.undoWarningModal.participant,
    setParticipantToUndo: () => {},
    showEventCheckInWarning: modals.eventCheckInWarningModal.isOpen,
    setShowEventCheckInWarning: (open: boolean) => open ? {} : modals.eventCheckInWarningModal.close(),
    participantToCheckIn: modals.eventCheckInWarningModal.participant,
    setParticipantToCheckIn: () => {},
    participants,
    selectedSession,
    calculateStatCounts: () => filtering.statCounts,
    getFilteredParticipants: () => filtering.filteredParticipants,
    getParticipantCheckInStatus: filtering.getParticipantCheckInStatus,
    hasRestrictedTicketClass: filtering.hasRestrictedTicketClass,
    handleRegisterConfirm,
    handleUndoCheckInConfirm,
    handleUndoCheckInCancel,
    handleEventCheckInConfirm,
    handleEventCheckInCancel,
    handleParticipantAction: actions.handleParticipantAction,
    loadSettings: settings.reloadSettings,
    showRegisterNewAttendeeModal: modals.registerNewAttendeeModal.isOpen,
    setShowRegisterNewAttendeeModal: (open: boolean) => open ? modals.registerNewAttendeeModal.open() : modals.registerNewAttendeeModal.close(),
    handleRegisterNewAttendeeSelect,
    showCheckInNewAttendeeModal: modals.checkInNewAttendeeModal.isOpen,
    setShowCheckInNewAttendeeModal: (open: boolean) => open ? modals.checkInNewAttendeeModal.open() : modals.checkInNewAttendeeModal.close()
  };
};
