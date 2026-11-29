import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Job, JobService } from '../../../services/jobs';

@Component({
  selector: 'app-jobs-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './jobs-list.html'
})
export class JobsList implements OnInit {
  private jobService = inject(JobService);

  jobs: Job[] = [];
  loading = true;
  error = '';
  page = 1;
  totalPages = 1;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.jobService.getJobs(this.page).subscribe({
      next: (res) => {
        this.jobs = res.data;
        this.totalPages = res.totalPages;
        this.loading = false;
      },
      error: () => {
        this.error = 'Ma najamnech njibou el jobs';
        this.loading = false;
      }
    });
  }

  goTo(p: number): void {
    if (p < 1 || p > this.totalPages) return;
    this.page = p;
    this.load();
  }
}