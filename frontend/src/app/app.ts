import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';

interface ApiResponse {
  message: string;
  status?: string;
}

@Component({
  selector: 'app-root',
  imports: [DatePipe],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('FlaskLink');
  protected readonly backendUrl = 'http://localhost:5000';
  protected readonly flaskMessage = signal('');
  protected readonly backendStatus = signal<'checking' | 'online' | 'offline'>('checking');
  protected readonly isLoading = signal(false);
  protected readonly lastChecked = signal<Date | null>(null);

  constructor(private http: HttpClient) {
    this.checkBackend();
  }

  checkBackend() {
    this.isLoading.set(true);
    this.backendStatus.set('checking');

    this.http.get<ApiResponse>(`${this.backendUrl}/api/hello`).subscribe({
      next: (response) => {
        this.flaskMessage.set(response.message);
        this.backendStatus.set('online');
        this.lastChecked.set(new Date());
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Backend connection failed:', error);
        this.flaskMessage.set('The Flask service could not be reached.');
        this.backendStatus.set('offline');
        this.lastChecked.set(new Date());
        this.isLoading.set(false);
      }
    });
  }
}
