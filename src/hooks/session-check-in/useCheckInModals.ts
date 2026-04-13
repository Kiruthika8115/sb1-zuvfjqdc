import { useState } from 'react';
import { Participant } from '../../data/participantsData';

type ModalMode = 'register-and-check-in' | 'check-in-only';

export const useCheckInModals = () => {
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [participantToRegister, setParticipantToRegister] = useState<Participant | null>(null);
  const [modalMode, setModalMode] = useState<ModalMode>('register-and-check-in');
  const [skipPaymentOptions, setSkipPaymentOptions] = useState(false);

  const [showSettingsSlidePane, setShowSettingsSlidePane] = useState(false);

  const [showUndoCheckInWarning, setShowUndoCheckInWarning] = useState(false);
  const [participantToUndo, setParticipantToUndo] = useState<Participant | null>(null);

  const [showEventCheckInWarning, setShowEventCheckInWarning] = useState(false);
  const [participantToCheckIn, setParticipantToCheckIn] = useState<Participant | null>(null);

  const [showRegisterNewAttendeeModal, setShowRegisterNewAttendeeModal] = useState(false);

  const [showCheckInNewAttendeeModal, setShowCheckInNewAttendeeModal] = useState(false);

  const openRegisterModal = (participant: Participant, mode: ModalMode, skipPayment: boolean = false) => {
    setShowCheckInNewAttendeeModal(false);
    setShowRegisterNewAttendeeModal(false);
    setParticipantToRegister(participant);
    setModalMode(mode);
    setSkipPaymentOptions(skipPayment);
    setShowRegisterModal(true);
  };

  const closeRegisterModal = () => {
    setShowRegisterModal(false);
    setParticipantToRegister(null);
  };

  const openSettingsSlidePane = () => {
    setShowSettingsSlidePane(true);
  };

  const closeSettingsSlidePane = () => {
    setShowSettingsSlidePane(false);
  };

  const openUndoCheckInWarning = (participant: Participant) => {
    setShowCheckInNewAttendeeModal(false);
    setShowRegisterNewAttendeeModal(false);
    setParticipantToUndo(participant);
    setShowUndoCheckInWarning(true);
  };

  const closeUndoCheckInWarning = () => {
    setShowUndoCheckInWarning(false);
    setParticipantToUndo(null);
  };

  const openEventCheckInWarning = (participant: Participant) => {
    setShowCheckInNewAttendeeModal(false);
    setShowRegisterNewAttendeeModal(false);
    setParticipantToCheckIn(participant);
    setShowEventCheckInWarning(true);
  };

  const closeEventCheckInWarning = () => {
    setShowEventCheckInWarning(false);
    setParticipantToCheckIn(null);
  };

  const openRegisterNewAttendeeModal = () => {
    setShowRegisterNewAttendeeModal(true);
  };

  const closeRegisterNewAttendeeModal = () => {
    setShowRegisterNewAttendeeModal(false);
  };

  const openCheckInNewAttendeeModal = () => {
    setShowCheckInNewAttendeeModal(true);
  };

  const closeCheckInNewAttendeeModal = () => {
    setShowCheckInNewAttendeeModal(false);
  };

  return {
    registerModal: {
      isOpen: showRegisterModal,
      participant: participantToRegister,
      mode: modalMode,
      skipPaymentOptions,
      open: openRegisterModal,
      close: closeRegisterModal,
      setMode: setModalMode
    },
    settingsModal: {
      isOpen: showSettingsSlidePane,
      open: openSettingsSlidePane,
      close: closeSettingsSlidePane
    },
    undoWarningModal: {
      isOpen: showUndoCheckInWarning,
      participant: participantToUndo,
      open: openUndoCheckInWarning,
      close: closeUndoCheckInWarning
    },
    eventCheckInWarningModal: {
      isOpen: showEventCheckInWarning,
      participant: participantToCheckIn,
      open: openEventCheckInWarning,
      close: closeEventCheckInWarning
    },
    registerNewAttendeeModal: {
      isOpen: showRegisterNewAttendeeModal,
      open: openRegisterNewAttendeeModal,
      close: closeRegisterNewAttendeeModal
    },
    checkInNewAttendeeModal: {
      isOpen: showCheckInNewAttendeeModal,
      open: openCheckInNewAttendeeModal,
      close: closeCheckInNewAttendeeModal
    }
  };
};
