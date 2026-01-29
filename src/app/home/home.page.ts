import { Component } from '@angular/core';
import { Browser } from '@capacitor/browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

constructor(private router: Router) {}

services = [
  {
    label: 'PGC WEBSITE',
    icon: 'business-outline', // Provincial Government / Capitol
    url: 'https://cagayan.gov.ph'

  },
  {
    label: 'CPLRC WEBSITE',
    icon: 'library-outline', // Library ✔
     url: 'https://cplrc.org/'
  },
  {
    label: 'TOURISM WEBSITE',
    icon: 'map-outline',
    url: 'https://endlessfuncagayan.com/',
    new: true // Tourism / destinations
  },
  {
    label: 'PDRRMO WEBSITE',
    icon: 'warning-outline', // Disaster / emergency ✔
     url: 'https://pdrrmo.cagayan.gov.ph/'
  },
  {
    label: 'SANGGUNIANG PANLALAWIGAN WEBSITE',
    icon: 'people-outline', // Legislative body / council
     url: 'https://sp.cagayan.gov.ph/'
  }
];
async openLink(url: string) {
    if (!url) return;

    await Browser.open({
      url,
      presentationStyle: 'fullscreen'
    });
  }
  openInternal(url: string) {
  this.router.navigate(['/web-view'], {
    queryParams: { url }
  });
}
}
