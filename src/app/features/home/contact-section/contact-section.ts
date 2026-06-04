import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-contact-section',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-section.html', 
  styleUrl: './contact-section.css' ,   
})
export class ContactSection { 
  // 1. تعريف المتغير (الحالة الابتدائية)
isLoading: boolean = false

// 2. الدالة اللي بتغير الحالة
login() {
  this.isLoading = true; // هنا بدأنا التحميل[cite: 1]
  
  // محاكاة لانتظار الـ API (بعد 3 ثواني هيرجع يفتح تاني)
  setTimeout(() => {
    this.isLoading = false;
  }, 1000);
}
}