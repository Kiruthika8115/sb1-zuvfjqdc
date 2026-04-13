import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSessionCheckIn } from '../../hooks/useSessionCheckIn';
import { SessionCheckInHeader } from '../../components/session-check-in/SessionCheckInHeader';
import { SessionInfoBar } from '../../components/session-check-in/SessionInfoBar';
import { SessionCheckInStats } from '../../components/session-check-in/SessionCheckInStats';
import { ParticipantsTable } from '../../components/session-check-in/ParticipantsTable';
import { AttendeeProfileSlidePane } from '../../components/AttendeeProfileSlidePane';
import { RegisterAndCheckInModal } from '../../components/RegisterAndCheckInModal';
import { RegisterNewAttendeeModal } from '../../components/RegisterNewAttendeeModal';
import { CheckInNewAttendeeModal } from '../../components/CheckInNewAttendeeModal';
import { SessionCheckInSettingsSlidePane } from '../../components/SessionCheckInSettingsSlidePane';
import { UndoCheckInWarningModal } from '../../components/UndoCheckInWarningModal';
import { EventCheckInWarningModal } from '../../components/EventCheckInWarningModal';
import { Toast } from '../../components/ui';

export const ManageSessionCheckInScreen: React.FC = () => {
  const { spaceId, eventId, sessionId } = useParams<{ spaceId: string; eventId: string; sessionId: string }>();
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const showSuccessToast = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
  };

  const {
    searchQuery,
    setSearchQuery,
    selectedStat,
    setSelectedStat,
    showSessionDropdown,
    setShowSessionDropdown,
    selectedSessionId,
    setSelectedSessionId,
    selectedParticipant,
    setSelectedParticipant,
    showRestrictedTicketHolders,
    setShowRestrictedTicketHolders,
    checkOutEnabled,
    allowMultipleEntry,
    showRegisterModal,
    setShowRegisterModal,
    participantToRegister,
    setParticipantToRegister,
    modalMode,
    skipPaymentOptions,
    showSettingsSlidePane,
    setShowSettingsSlidePane,
    checkInType,
    setCheckInType,
    showTypeDropdown,
    setShowTypeDropdown,
    showUndoCheckInWarning,
    participantToUndo,
    showEventCheckInWarning,
    participantToCheckIn,
    selectedSession,
    calculateStatCounts,
    getFilteredParticipants,
    getParticipantCheckInStatus,
    hasRestrictedTicketClass,
    handleRegisterConfirm,
    handleUndoCheckInConfirm,
    handleUndoCheckInCancel,
    handleEventCheckInConfirm,
    handleEventCheckInCancel,
    handleParticipantAction,
    loadSettings,
    showRegisterNewAttendeeModal,
    setShowRegisterNewAttendeeModal,
    handleRegisterNewAttendeeSelect,
    showCheckInNewAttendeeModal,
    setShowCheckInNewAttendeeModal,
    participants
  } = useSessionCheckIn({ eventId, sessionId, showSuccessToast });

  const statCounts = calculateStatCounts();
  const filteredParticipants = getFilteredParticipants();

  return (
    <div className="h-screen flex flex-col bg-[#0a0e4a]">
      <SessionCheckInHeader
        spaceId={spaceId}
        eventId={eventId}
        checkInType={checkInType}
        showTypeDropdown={showTypeDropdown}
        setShowTypeDropdown={setShowTypeDropdown}
        onTypeChange={setCheckInType}
        onSettingsClick={() => setShowSettingsSlidePane(true)}
      />

      <SessionInfoBar
        spaceId={spaceId}
        eventId={eventId}
        selectedSessionId={selectedSessionId}
        showSessionDropdown={showSessionDropdown}
        setShowSessionDropdown={setShowSessionDropdown}
        onSessionChange={setSelectedSessionId}
      />

      <div className="flex-1 flex overflow-hidden bg-gray-50">
        <SessionCheckInStats
          selectedStat={selectedStat}
          onStatSelect={setSelectedStat}
          registrationRequired={selectedSession?.registrationRequired || false}
          checkOutEnabled={checkOutEnabled}
          statCounts={statCounts}
        />

        <ParticipantsTable
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filteredParticipants={filteredParticipants}
          selectedStat={selectedStat}
          showRestrictedTicketHolders={showRestrictedTicketHolders}
          setShowRestrictedTicketHolders={setShowRestrictedTicketHolders}
          selectedSession={selectedSession}
          checkOutEnabled={checkOutEnabled}
          allowMultipleEntry={allowMultipleEntry}
          getParticipantCheckInStatus={getParticipantCheckInStatus}
          hasRestrictedTicketClass={hasRestrictedTicketClass}
          onParticipantAction={handleParticipantAction}
          onParticipantSelect={setSelectedParticipant}
          onRegisterNewAttendee={() => setShowRegisterNewAttendeeModal(true)}
          onCheckInNewAttendee={() => setShowCheckInNewAttendeeModal(true)}
        />
      </div>

      {selectedParticipant && eventId && (
        <AttendeeProfileSlidePane
          participant={selectedParticipant}
          registrationRequired={selectedSession?.registrationRequired || false}
          checkOutEnabled={checkOutEnabled}
          allowMultipleEntry={allowMultipleEntry}
          eventId={eventId}
          sessionId={selectedSessionId}
          onClose={() => setSelectedParticipant(null)}
          onAction={(action) => {
            handleParticipantAction(selectedParticipant.id, action);
          }}
          pendingAmount={
            selectedParticipant.paymentStatus === 'pending'
              ? `AED ${
                  ((selectedParticipant.ticketPendingAmount || 0) + (selectedParticipant.status ? (selectedSession?.registrationPrice || 0) : 0)).toFixed(2)
                }`
              : undefined
          }
          ticketPendingAmount={selectedParticipant.ticketPendingAmount}
          sessionPrice={selectedParticipant.status ? (selectedSession?.registrationPrice || undefined) : undefined}
        />
      )}

      {showRegisterModal && participantToRegister && selectedSession && (
        <RegisterAndCheckInModal
          isOpen={showRegisterModal}
          onClose={() => {
            setShowRegisterModal(false);
            setParticipantToRegister(null);
            if (showRegisterNewAttendeeModal) {
              setShowRegisterNewAttendeeModal(false);
            }
          }}
          participant={{
            id: participantToRegister.id,
            name: participantToRegister.name,
            email: participantToRegister.email,
            avatar: participantToRegister.avatar
          }}
          session={{
            id: selectedSession.id,
            title: selectedSession.title,
            date: selectedSession.date,
            startTime: selectedSession.startTime,
            endTime: selectedSession.endTime,
            location: selectedSession.hall,
            category: selectedSession.category,
            categoryColor: selectedSession.categoryColor
          }}
          onConfirm={handleRegisterConfirm}
          mode={modalMode}
          pendingAmount={`AED ${
            ((participantToRegister.ticketPendingAmount || 0) + (selectedSession.registrationPrice || 0)).toFixed(2)
          }`}
          ticketPendingAmount={participantToRegister.ticketPendingAmount}
          sessionPrice={selectedSession.registrationPrice || undefined}
          skipPaymentOptions={skipPaymentOptions}
        />
      )}

      {showSettingsSlidePane && eventId && (
        <SessionCheckInSettingsSlidePane
          eventId={eventId}
          onClose={() => {
            setShowSettingsSlidePane(false);
            loadSettings();
          }}
        />
      )}

      {showUndoCheckInWarning && participantToUndo && (
        <UndoCheckInWarningModal
          isOpen={showUndoCheckInWarning}
          participantName={participantToUndo.name}
          actionType={participantToUndo.lastCheckInAction || 'check-in-only'}
          onConfirm={handleUndoCheckInConfirm}
          onCancel={handleUndoCheckInCancel}
        />
      )}

      {showEventCheckInWarning && participantToCheckIn && (
        <EventCheckInWarningModal
          isOpen={showEventCheckInWarning}
          participantName={participantToCheckIn.name}
          onConfirm={handleEventCheckInConfirm}
          onCancel={handleEventCheckInCancel}
        />
      )}

      {showRegisterNewAttendeeModal && selectedSession && !showRegisterModal && (
        <RegisterNewAttendeeModal
          isOpen={showRegisterNewAttendeeModal}
          onClose={() => setShowRegisterNewAttendeeModal(false)}
          participants={participants}
          selectedSession={selectedSession}
          onParticipantSelect={handleRegisterNewAttendeeSelect}
          hasRestrictedTicketClass={hasRestrictedTicketClass}
        />
      )}

      {showCheckInNewAttendeeModal && selectedSession && (
        <CheckInNewAttendeeModal
          isOpen={showCheckInNewAttendeeModal}
          onClose={() => setShowCheckInNewAttendeeModal(false)}
          participants={participants}
          isRestrictedSession={!selectedSession.availableForAll && selectedSession.allowedTicketClasses !== undefined}
          onParticipantAction={handleParticipantAction}
          hasRestrictedTicketClass={hasRestrictedTicketClass}
          getParticipantCheckInStatus={getParticipantCheckInStatus}
          sessionPrice={selectedSession.registrationPrice}
          registrationRequired={selectedSession.registrationRequired}
        />
      )}

      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
};
