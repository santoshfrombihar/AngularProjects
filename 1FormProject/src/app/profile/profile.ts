import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
   name : string = "santosh";
   age : number = 24;
   gender : string = "male";
   description : string = "no desc";
}
