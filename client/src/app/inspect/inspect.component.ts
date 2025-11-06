import { Component, Input, OnInit } from '@angular/core';
import { UserService } from 'src/user.service';

interface UserProfile {
  username: string
  name: string
  location: string
  bio: string
  avatar_url: string
  titles: string[]
  "favorite-language": string
  "public-repos": number
  "total-stars": number
  "highest-starred": number
  "perfect-repos": number
  followers: number
  following: number
}

@Component({
  selector: 'app-inspect',
  templateUrl: './inspect.component.html',
  styleUrls: ['./inspect.component.css']
})
export class InspectComponent implements OnInit {

  username: string = ""
  userData: UserProfile | null = null
  error: string | null = null



  constructor(private userService: UserService) { }

  ngOnInit(): void {
  }

  receiveUsername(valueEmitted: string) {
    this.username = valueEmitted
  }

  async onSubmit() {
    try {
      const result = await this.userService.inspectUser(this.username)
      this.userData = result as UserProfile;
      this.error = null;
      console.log(this.userData) // testing
    } catch (err: any) {
      this.userData = null

      if (err.error && (err.error.tips || err.error.error)) {
        this.error = err.error.tips || err.error.error;
      } else {
        this.error = 'An unexpected error occured while fetching the data';
      }
      console.error('API error:', err);
    }
  }

}
