import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { EquipmentList } from './features/equipment/equipment-list/equipment-list';
import { EquipmentDetails } from './features/equipment/equipment-details/equipment-details';
import { ReservationList } from './features/reservation/reservation-list/reservation-list';
import { JobsList } from './features/jobs/jobs-list/jobs-list';
import { JobsForm } from './features/jobs/jobs-form/jobs-form';
import { JobsDetail } from './features/jobs/jobs-detail/jobs-detail';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'equipment', component: EquipmentList },
  { path: 'equipment/:id', component: EquipmentDetails },
  { path: 'booking/:id', component: EquipmentDetails },
  { path: 'reservations', component: ReservationList },
  // 'jobs/new' lazem ykoun 9bal 'jobs/:id'
  { path: 'jobs', component: JobsList },
  { path: 'jobs/new', component: JobsForm },
  { path: 'jobs/:id', component: JobsDetail },
  { path: '**', redirectTo: '' }
];