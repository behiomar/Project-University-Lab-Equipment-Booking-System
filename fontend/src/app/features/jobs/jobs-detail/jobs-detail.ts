import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Job, JobService } from '../../../services/jobs';

@Component({
  selector: 'app-jobs-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './jobs-detail.html'
})
export class JobsDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private jobService = inject(JobService);

  job: Job | null = null;
  loading = true;
  error = '';

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'Id manquant';
      this.loading = false;
      return;
    }
    this.jobService.getJob(id).subscribe({
      next: (job) => {
        this.job = job;
        this.loading = false;
      },
      error: () => {
        this.error = 'Job ma l9ineehech';
        this.loading = false;
      }
    });
  }
}