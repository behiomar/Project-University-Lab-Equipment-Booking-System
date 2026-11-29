import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Reservation } from '../../../core/models/reservation';
import { Equipment } from '../../../core/models/equipment';
import { ReservationService } from '../../../services/reservation';
import { EquipmentService } from '../../../services/equipment';

@Component({
  selector: 'app-reservation-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reservation-list.html'
})
export class ReservationList implements OnInit {
  private reservationService = inject(ReservationService);
  private equipmentService = inject(EquipmentService);

  reservations: Reservation[] = [];
  equipments: Equipment[] = [];

  equipmentId: number | null = null;
  startDate = '';
  endDate = '';
  message = '';
  isError = false;

  ngOnInit(): void {
    this.equipmentService.getAll().subscribe({
      next: (d: Equipment[]) => (this.equipments = d.filter((e) => e.status === 'Available')),
      error: () => this.show('Ma najamnech njibou el equipment', true)
    });
    this.load();
  }

  load(): void {
    this.reservationService.getMine().subscribe({
      next: (d: Reservation[]) => (this.reservations = d),
      error: () => this.show('Ma najamnech njibou el reservations', true)
    });
  }

  book(): void {
    if (!this.equipmentId || !this.startDate || !this.endDate) {
      this.show('3abbi kol el champs', true);
      return;
    }
    if (this.endDate <= this.startDate) {
      this.show('El date de fin lazem tkoun ba3d el date de debut', true);
      return;
    }

    this.reservationService.create(this.equipmentId, this.startDate, this.endDate).subscribe({
      next: () => {
        this.show('Reservation tsajjlet', false);
        this.load();
      },
      error: (err: any) =>
        this.show(
          err.status === 409
            ? 'El equipment mahjouz fi hethi el fatra'
            : err.error?.message || 'Erreur',
          true
        )
    });
  }

  cancel(id: number): void {
    if (!confirm('Tنحi el reservation?')) return;
    this.reservationService.remove(id).subscribe({
      next: () => this.load(),
      error: (err: any) => this.show(err.error?.message || 'Erreur', true)
    });
  }

  private show(msg: string, isError: boolean): void {
    this.message = msg;
    this.isError = isError;
  }
}