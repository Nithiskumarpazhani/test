import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AtmMoneyComponent } from './atm-money/atm-money.component';

const routes: Routes = [
  {path:'', redirectTo: '/atm-money', pathMatch:'full'},
  {path:'atm-money',component: AtmMoneyComponent}
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
