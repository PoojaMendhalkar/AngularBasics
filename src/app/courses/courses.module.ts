import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseDipslayComponent } from './course-dipslay/course-dipslay.component';
import { JavascriptComponent } from './javascript/javascript.component';
import { AngularComponent } from './angular/angular.component';
import { ReactComponent } from './react/react.component';



@NgModule({
  declarations: [
    CourseDipslayComponent,
    JavascriptComponent,
    AngularComponent,
    ReactComponent
  ],
  imports: [
    CommonModule
  ],
  exports:[
    CourseDipslayComponent,
    JavascriptComponent,
    AngularComponent,
    ReactComponent
  ]
})
export class CoursesModule { }
