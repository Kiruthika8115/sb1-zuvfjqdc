import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout, EventLayout } from './components/layout';
import { HomeScreen } from './screens/HomeScreen';
import { AttendeeProfilesScreen } from './screens/AttendeeProfilesScreen';
import { SpaceSettingsScreen } from './screens/SpaceSettingsScreen';
import { PortalSettingsScreen } from './screens/PortalSettingsScreen';
import { OverviewScreen } from './screens/event/OverviewScreen';
import { EventInfoScreen } from './screens/event/EventInfoScreen';
import { TeamScreen } from './screens/event/TeamScreen';
import { AgendaScreen } from './screens/event/AgendaScreen';
import { SessionsScreen } from './screens/event/SessionsScreen';
import { SpeakersScreen } from './screens/event/SpeakersScreen';
import { SponsorsScreen } from './screens/event/SponsorsScreen';
import { PromoteScreen } from './screens/event/PromoteScreen';
import { EngagementScreen } from './screens/event/EngagementScreen';
import { EventLibraryScreen } from './screens/event/EventLibraryScreen';
import { CustomFormsScreen } from './screens/event/CustomFormsScreen';
import { OnAirScreen } from './screens/event/OnAirScreen';
import { ZonesScreen } from './screens/event/ZonesScreen';
import { RegistrationsScreen } from './screens/event/RegistrationsScreen';
import { ExhibitorsScreen } from './screens/event/ExhibitorsScreen';
import { DesignScreen } from './screens/event/DesignScreen';
import { CommunicateScreen } from './screens/event/CommunicateScreen';
import { AbstractsScreen } from './screens/event/AbstractsScreen';
import { ReportsScreen } from './screens/event/ReportsScreen';
import { EventDayScreen } from './screens/event/EventDayScreen';
import { EventSettingsScreen } from './screens/event/EventSettingsScreen';
import { SessionCheckInScreen } from './screens/event/SessionCheckInScreen';
import { ManageSessionCheckInScreen } from './screens/event/ManageSessionCheckInScreen';
import { CheckpointsScreen } from './screens/event/CheckpointsScreen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/space-1/events" replace />} />
        <Route path="/:spaceId" element={<AppLayout />}>
          <Route path="events" element={<HomeScreen />} />
          <Route path="attendee-profile-management/dashboard" element={<AttendeeProfilesScreen />} />
          <Route path="settings" element={<SpaceSettingsScreen />} />
        </Route>
        <Route path="/:spaceId/event/:eventId/session-check-in" element={<SessionCheckInScreen />} />
        <Route path="/:spaceId/event/:eventId/session-check-in/:sessionId/manage" element={<ManageSessionCheckInScreen />} />
        <Route path="/:spaceId/event/:eventId" element={<EventLayout />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<OverviewScreen />} />
          <Route path="details" element={<EventInfoScreen />} />
          <Route path="team/members" element={<TeamScreen />} />
          <Route path="agenda/day-id/timeline" element={<AgendaScreen />} />
          <Route path="sessions" element={<SessionsScreen />} />
          <Route path="speakers" element={<SpeakersScreen />} />
          <Route path="sponsors/setup/sponsors" element={<SponsorsScreen />} />
          <Route path="promote" element={<PromoteScreen />} />
          <Route path="engagement" element={<EngagementScreen />} />
          <Route path="event-library" element={<EventLibraryScreen />} />
          <Route path="custom-forms" element={<CustomFormsScreen />} />
          <Route path="onair" element={<OnAirScreen />} />
          <Route path="zones" element={<ZonesScreen />} />
          <Route path="checkpoints" element={<CheckpointsScreen />} />
          <Route path="registrations" element={<RegistrationsScreen />} />
          <Route path="exhibitors" element={<ExhibitorsScreen />} />
          <Route path="website" element={<DesignScreen />} />
          <Route path="design" element={<DesignScreen />} />
          <Route path="adv-mails/list" element={<CommunicateScreen />} />
          <Route path="abstracts" element={<AbstractsScreen />} />
          <Route path="reports/overview" element={<ReportsScreen />} />
          <Route path="eventday" element={<EventDayScreen />} />
          <Route path="event-settings" element={<EventSettingsScreen />} />
        </Route>
        <Route path="/settings" element={<AppLayout />}>
          <Route index element={<PortalSettingsScreen />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
