import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user';
@Component({
  selector: 'app-user',
  templateUrl: './user.page.html',
  styleUrls: ['./user.page.scss'],
  standalone:false,
})

export class UserPage implements OnInit {
  users: any[] = [];
  name = '';
  email = '';

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.userService.getUsers().subscribe(res => {
      this.users = res as any[];
    });
  }

  addUser() {
    this.userService
      .createUser({ name: this.name, email: this.email })
      .subscribe(() => {
        this.name = '';
        this.email = '';
        this.load();
      });
  }

  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe(() => this.load());
  }
}