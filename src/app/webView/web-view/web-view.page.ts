import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-web-view',
  templateUrl: './web-view.page.html',
  styleUrls: ['./web-view.page.scss'],
  standalone:false,
})
export class WebViewPage implements OnInit {

  safeUrl!: SafeResourceUrl;

  constructor(
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer
  ) {
    const url = this.route.snapshot.queryParamMap.get('url');
    if (url) {
      this.safeUrl =
        this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }
  }

  ngOnInit() {
  }

}
