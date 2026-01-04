import { Component } from '@angular/core';
import { EnrollService } from 'src/app/service/enroll.service';

@Component({
  selector: 'app-angular',
  templateUrl: './angular.component.html',
  styleUrls: ['./angular.component.css']
})
export class AngularComponent {

  title="Angular";
  constructor(private enrollService:EnrollService)
  {}
  onEnroll()
  {
  //alert("The "+this.title+" course enrolled successfuly");
  this.enrollService.onEnrollCommon(this.title);
  }
}
