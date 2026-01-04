import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-hooks',
  templateUrl: './hooks.component.html',
  styleUrls: ['./hooks.component.css']
})
export class HooksComponent implements OnInit, OnDestroy{

  ngOnInit(): void {
      alert("hi this is on init...")
  }
  ngOnDestroy(): void {
      alert("Hi on destroy...")
  }
}
