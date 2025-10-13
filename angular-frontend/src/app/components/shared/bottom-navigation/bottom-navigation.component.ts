import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LucideAngularModule, Home, Heart, BookOpen, User } from 'lucide-angular';

interface NavItem {
  id: string;
  label: string;
  icon: any;
  route: string;
}

@Component({
  selector: 'app-bottom-navigation',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule
  ],
  templateUrl: './bottom-navigation.component.html',
  styleUrls: ['./bottom-navigation.component.css']
})
export class BottomNavigationComponent {
  @Input() activeScreen: string = '';

  // Icons
  Home = Home;
  Heart = Heart;
  BookOpen = BookOpen;
  User = User;

  navItems: NavItem[] = [
    { id: "home", label: "Inicio", icon: Home, route: "/patient/home" },
    { id: "emotions", label: "Emociones", icon: Heart, route: "/patient/emotions" },
    { id: "library", label: "Biblioteca", icon: BookOpen, route: "/patient/library" },
    { id: "profile", label: "Perfil", icon: User, route: "/patient/profile" },
  ];

  constructor(private router: Router) {}

  onScreenChange(item: NavItem): void {
    this.router.navigate([item.route]);
  }
}
