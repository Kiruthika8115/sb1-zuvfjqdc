import { useState, useMemo, useEffect } from 'react';
import { Participant } from '../../data/participantsData';
import { SessionCheckIn } from '../../data/sessionCheckInData';

type StatType = 'all' | 'registered' | 'attended' | 'checked-in' | 'yet-to-check-in' | 'checked-out' | 'yet-to-register';

export interface UseParticipantFilteringProps {
  participants: Participant[];
  selectedSession: SessionCheckIn | undefined;
}

export const useParticipantFiltering = ({ participants, selectedSession }: UseParticipantFilteringProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStat, setSelectedStat] = useState<StatType>('checked-in');
  const [showRestrictedTicketHolders, setShowRestrictedTicketHolders] = useState(false);

  useEffect(() => {
    if (selectedSession) {
      if (selectedSession.registrationRequired) {
        setSelectedStat('yet-to-check-in');
      } else {
        setSelectedStat('checked-in');
      }
    }
  }, [selectedSession?.id, selectedSession?.registrationRequired]);

  const getParticipantCheckInStatus = (participant: Participant): 'yet-to-register' | 'yet-to-check-in' | 'checked-in' | 'checked-out' => {
    if (selectedSession?.registrationRequired) {
      const isUnregistered = !participant.status;
      if (isUnregistered) {
        return 'yet-to-register';
      }
    }

    if (participant.checkOutTime) {
      return 'checked-out';
    }
    if (participant.checkInTime) {
      return 'checked-in';
    }
    return 'yet-to-check-in';
  };

  const hasRestrictedTicketClass = (participant: Participant): boolean => {
    if (!selectedSession || selectedSession.availableForAll || !selectedSession.allowedTicketClasses) {
      return false;
    }
    return !selectedSession.allowedTicketClasses.includes(participant.ticketClass);
  };

  const statCounts = useMemo(() => {
    let eligibleParticipants = participants;
    let restrictedParticipants: Participant[] = [];

    if (selectedSession && !selectedSession.availableForAll && selectedSession.allowedTicketClasses) {
      eligibleParticipants = participants.filter(p =>
        selectedSession.allowedTicketClasses?.includes(p.ticketClass)
      );

      if (showRestrictedTicketHolders) {
        restrictedParticipants = participants.filter(p =>
          !selectedSession.allowedTicketClasses?.includes(p.ticketClass)
        );
      }
    }

    const allCount = eligibleParticipants.length;
    const registeredCount = eligibleParticipants.filter(p => p.status === 'paid' || p.paymentStatus === 'paid').length;
    const attendedCount = eligibleParticipants.filter(p => p.checkInTime).length;
    const checkedInCount = eligibleParticipants.filter(p => p.checkInTime && !p.checkOutTime).length;
    const checkedOutCount = eligibleParticipants.filter(p => p.checkOutTime).length;

    let yetToCheckInCount = eligibleParticipants.filter(p => !p.checkInTime).length;
    let yetToRegisterCount = eligibleParticipants.filter(p => !p.status).length;

    if (showRestrictedTicketHolders && restrictedParticipants.length > 0) {
      if (selectedSession?.registrationRequired) {
        yetToRegisterCount += restrictedParticipants.length;
      } else {
        yetToCheckInCount += restrictedParticipants.length;
      }
    }

    return {
      all: allCount,
      registered: registeredCount,
      attended: attendedCount,
      checkedIn: checkedInCount,
      yetToCheckIn: yetToCheckInCount,
      checkedOut: checkedOutCount,
      yetToRegister: yetToRegisterCount
    };
  }, [participants, selectedSession, showRestrictedTicketHolders]);

  const filteredParticipants = useMemo(() => {
    let filteredList = participants;

    if (selectedStat !== 'all') {
      filteredList = participants.filter(participant => {
        const checkInStatus = getParticipantCheckInStatus(participant);
        const isRestricted = hasRestrictedTicketClass(participant);

        switch (selectedStat) {
          case 'registered':
            return participant.status === 'paid' || participant.paymentStatus === 'paid';
          case 'attended':
            return !!participant.checkInTime;
          case 'checked-in':
            return checkInStatus === 'checked-in';
          case 'yet-to-check-in':
            if (showRestrictedTicketHolders && isRestricted && !selectedSession?.registrationRequired) {
              return true;
            }
            return checkInStatus === 'yet-to-check-in';
          case 'checked-out':
            return checkInStatus === 'checked-out';
          case 'yet-to-register':
            if (showRestrictedTicketHolders && isRestricted && selectedSession?.registrationRequired) {
              return true;
            }
            return !participant.status;
          default:
            return true;
        }
      });
    }

    if (selectedSession && !selectedSession.availableForAll && selectedSession.allowedTicketClasses) {
      if (!showRestrictedTicketHolders) {
        filteredList = filteredList.filter(participant =>
          selectedSession.allowedTicketClasses?.includes(participant.ticketClass)
        );
      } else if (selectedStat === 'yet-to-register' || selectedStat === 'yet-to-check-in') {
        filteredList = filteredList;
      } else {
        filteredList = filteredList.filter(participant =>
          selectedSession.allowedTicketClasses?.includes(participant.ticketClass)
        );
      }
    }

    if (searchQuery) {
      filteredList = filteredList.filter(participant =>
        participant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        participant.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        participant.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        participant.ticketOrderNumber.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filteredList;
  }, [participants, selectedStat, selectedSession, showRestrictedTicketHolders, searchQuery]);

  return {
    searchQuery,
    setSearchQuery,
    selectedStat,
    setSelectedStat,
    showRestrictedTicketHolders,
    setShowRestrictedTicketHolders,
    statCounts,
    filteredParticipants,
    getParticipantCheckInStatus,
    hasRestrictedTicketClass
  };
};
