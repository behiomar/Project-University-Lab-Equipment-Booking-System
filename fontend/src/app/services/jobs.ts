import { Service } from '@angular/core';

@Service()
export class Jobs {}
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Job {
  id: number;
  title: string;
  description: string;
  budget: number;
  skills: string[];
  deadline?: string | null;
  urgent: boolean;
  status?: string;
  created_at?: string;
}

export interface JobPayload {
  title: string;
  description: string;
  budget: number;
  skills: string[];
  deadline?: string;
  urgent: boolean;
}

export interface JobsResponse {
  data: Job[];
  page: number;
  totalPages: number;
  total: number;
}

@Injectable({ providedIn: 'root' })
export class JobService {
  private http = inject(HttpClient);
  private api = 'http://localhost:3000/api/jobs';

  getJobs(page = 1, sort = '', skills = ''): Observable<JobsResponse> {
    let params = new HttpParams().set('page', page);
    if (sort) params = params.set('sort', sort);
    if (skills) params = params.set('skills', skills);
    return this.http.get<JobsResponse>(this.api, { params });
  }

  getJob(id: string): Observable<Job> {
    return this.http.get<Job>(`${this.api}/${id}`);
  }

  createJob(job: JobPayload): Observable<Job> {
    return this.http.post<Job>(this.api, job);
  }
}