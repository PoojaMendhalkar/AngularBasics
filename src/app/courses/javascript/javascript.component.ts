import { Component } from '@angular/core';
import { EnrollService } from 'src/app/service/enroll.service';

@Component({
  selector: 'app-javascript',
  templateUrl: './javascript.component.html',
  styleUrls: ['./javascript.component.css']
})
export class JavascriptComponent {

  title="Javascript";
  constructor(private enrollService:EnrollService)
  {}
  onEnroll()
  {
  //alert("The "+this.title+" course enrolled successfuly");
  this.enrollService.onEnrollCommon(this.title);
  }

}
