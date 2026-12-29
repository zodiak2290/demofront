import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { buscarDemo } from '../constantes/demos.constantes';
import { DemoLanding } from '../interfaces/demo-landing.interface';

@Component({
  selector: 'app-demo-landing',
  imports: [RouterModule],
  standalone: true,
  templateUrl: './demo-landing.component.html',
  styleUrls: ['./demo-landing.component.css'],
})
export class DemoLandingComponent implements OnInit {
  private route = inject(ActivatedRoute);

  demo: DemoLanding | undefined;

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.demo = buscarDemo(params.get('slug'));
    });
  }
}
