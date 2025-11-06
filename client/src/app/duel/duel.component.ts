import { Component, OnInit } from '@angular/core';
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
  selector: 'app-duel',
  templateUrl: './duel.component.html',
  styleUrls: ['./duel.component.css']
})
export class DuelComponent implements OnInit {
  usernameOne: string = ""
  usernameTwo: string = ""

  userOneData: UserProfile | null = null
  userTwoData: UserProfile | null = null

  winner: string | null = null
  error: string | null = null


  constructor(private userService: UserService) { }

  ngOnInit(): void {
  }

  receiveUsernameOne(valueEmitted: string) {
    this.usernameOne = valueEmitted;
  }

  receiveUsernameTwo(valueEmitted: string) {
    this.usernameTwo = valueEmitted;
  }

  async onSubmit() {
    try {
      const result = await this.userService.duelUsers(this.usernameOne, this.usernameTwo);
      const [user1, user2] = result as UserProfile[];

      this.userOneData = user1
      this.userTwoData = user2

      this.winner = this.chooseWinner(user1, user2)
      this.error = null

    } catch (err: any) {
      this.userOneData = null
      this.userTwoData = null

      if (err.error && (err.error.tips || err.error.error)) {
        this.error = err.error.tips || err.error.error;
      } else {
        this.error = 'Could not fetch duel data.';
      }
      console.error('Dule API error:', err);
    }
  }

  chooseWinner(user1: UserProfile, user2: UserProfile): string {
    const score1 =
      user1['perfect-repos'] +
      user1['public-repos'] +
      user1['total-stars']

    const score2 =
      user2['perfect-repos'] +
      user2['public-repos'] +
      user2['total-stars']

    if (score1 === score2) {
      return "tie"
    } else if (score1 > score2) {
      return user1.username
    } else {
      return user2.username
    }
  }

  isHigher(stat1: number, stat2: number): boolean {
    return stat1 > stat2;
  }
}