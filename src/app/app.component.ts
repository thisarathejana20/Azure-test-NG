import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TestDTO } from './Test';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title: string = 'demo';
  constructor(private readonly httpClient: HttpClient) {}
  ngOnInit(): void {
    this.httpClient
      .get<TestDTO>('http://10.0.0.4:8080/test')
      .subscribe((data) => {
        this.title = data.name;
      });
  }
}
