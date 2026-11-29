import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { JobPayload, JobService } from '../../../services/jobs';

@Component({
  selector: 'app-jobs-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './jobs-form.html'
})
export class JobsForm {
  private fb = inject(FormBuilder);
  private jobService = inject(JobService);
  private router = inject(Router);

  serverErrors: string[] = [];
  loading = false;

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.minLength(20)]],
    budget: [null as number | null, [Validators.required, Validators.min(5), Validators.max(10000)]],
    skills: [''],
    deadline: [''],
    urgent: [false]
  });

  get f() {
    return this.form.controls;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.serverErrors = [];

    const v = this.form.value;
    const payload: JobPayload = {
      title: v.title ?? '',
      description: v.description ?? '',
      budget: Number(v.budget),
      urgent: !!v.urgent,
      skills: v.skills
        ? v.skills.split(',').map((s: string) => s.trim()).filter(Boolean)
        : []
    };
    if (v.deadline) payload.deadline = new Date(v.deadline).toISOString();

    this.jobService.createJob(payload).subscribe({
      next: () => this.router.navigate(['/jobs']),
      error: (err: any) => {
        this.loading = false;
        this.serverErrors =
          err.error?.errors?.map((e: any) => e.message) || [err.error?.message || 'Famma mochkla fel serveur'];
      }
    });
  }
}