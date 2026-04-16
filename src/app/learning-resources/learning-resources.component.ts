import {
  Component,
  ElementRef,
  inject,
  OnInit,
  Signal,
  TemplateRef,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { SafeLinkDirective } from './safe-link.directive';
import { NgIf } from '@angular/common';
import { AuthDirective } from '../auth/auth.directive';

@Component({
  selector: 'app-learning-resources',
  templateUrl: './learning-resources.component.html',
  styleUrl: './learning-resources.component.css',
  standalone: true,
  imports: [SafeLinkDirective, NgIf, AuthDirective],
})
export class LearningResourcesComponent {}
