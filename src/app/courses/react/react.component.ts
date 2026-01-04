import { Component } from '@angular/core';
import { EnrollService } from 'src/app/service/enroll.service';

@Component({
  selector: 'app-react',
  templateUrl: './react.component.html',
  styleUrls: ['./react.component.css']
})
export class ReactComponent {

  title="React";
  constructor(private enrollService:EnrollService)
  {}
  onEnroll()
  {
  //alert("The "+this.title+" course enrolled successfuly");
  this.enrollService.onEnrollCommon(this.title);
  }
}
