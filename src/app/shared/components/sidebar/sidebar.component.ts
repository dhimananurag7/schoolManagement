import { NgClass, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Menu, ChevronRight } from 'lucide-angular';

@Component({
  selector: 'app-sidebar',
  imports: [LucideAngularModule, NgClass, NgIf, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  readonly MenuIcon = Menu;
  readonly ChevronRightIcon = ChevronRight;
  isOpenSideBar:boolean = true;
  
  isSidebarOpen(){
    this.isOpenSideBar = !this.isOpenSideBar;
    console.log(this.isOpenSideBar);
  }

}
