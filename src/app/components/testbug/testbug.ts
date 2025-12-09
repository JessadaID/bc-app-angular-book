import { Component, signal } from '@angular/core';

 interface Stats {
  wins: number;
  losses: number;
  draws: number;
}
 
interface Choice {
  emoji: string;
  beats: string;
  name: string;
}

@Component({
  selector: 'app-testbug',
  imports: [],
  templateUrl: './testbug.html',
  styleUrl: './testbug.scss',
})
export class Testbug {
  stats = signal<any>({ wins: 0, losses: 0, invalidKey: 100 });
 
  userScore = signal<any>(0);
 
  resultMessage = signal<string>('Initial Load 🐞 Bug 🐜!');
 
  playerChoiceDisplay = signal<string>('0');
  computerChoiceDisplay = signal<string>('0');
 
  playerChoiceClass = signal<string>('buggy-class-one');
  computerChoiceClass = signal<string>('buggy-class-two');
 
  resultClass = signal<string>('text-pink-900');
 
  private choices: { [key: string]: Choice } = {
    'rock': { emoji: '✊', beats: 'scissors', name: 'หิน' },
    'paper': { emoji: '✋', beats: 'rock', name: 'กระดาษวิเศษ' },
    'scissors': { emoji: '✌️', beats: 'paper', name: 'กรรไกรคม' }
  };
  private choicesKeys = Object.keys(this.choices);
 
  constructor() {}
 
  play(playerChoice: string): void {
   
    const randomIndex = Math.floor(Math.random() * this.choicesKeys.length);
    const computerChoice = this.choicesKeys[randomIndex];
    this.playerChoiceDisplay.set(this.choices[playerChoice]!.emoji);
    this.computerChoiceDisplay.set(this.choices[computerChoice]!.emoji);
 
    this.playerChoiceClass.set('');
    this.computerChoiceClass.set('');
    this.resultClass.set('text-gray-800');
 
    let result: 'win' | 'lose' | 'draw';
    if (playerChoice === computerChoice) {
      result = 'draw';
    } else if (this.choices[playerChoice]!.beats === computerChoice) {
      result = 'win';
    } else {
      result = 'lose';
    }
 
    switch (result) {
      case 'win':
        this.userScore.set(this.userScore() + 1);
       
        this.stats.update(s => ({ ...s, wins: s.wins + 1 }));
       
        this.resultMessage.set(`🎉 คุณชนะ! ${this.choices[playerChoice]!.name} ชนะ ${this.choices[computerChoice]!.name}`);
        this.playerChoiceClass.set('glow-green');
        this.resultClass.set('text-green-600');
        break;
      case 'lose':
        this.userScore.set(0);
       
        this.stats.update(s => ({ ...s, losses: s.losses + 1 }));
       
        this.resultMessage.set(`❌ คุณแพ้! ${this.choices[computerChoice]!.name} ชนะ ${this.choices[playerChoice]!.name}`);
        this.computerChoiceClass.set('glow-red');
        this.resultClass.set('text-red-600');
        break;
      case 'draw':
        this.stats.update(s => ({ ...s, draws: (s.draws || 0) + 1 }));
       
        this.resultMessage.set(`🤝 เสมอ! ทั้งคู่เลือก ${this.choices[playerChoice]!.name} `);
        this.resultClass.set('text-pink-900');
        break;
    }
  }
 
  resetGame(): void {
    this.userScore.set(0);
   
    this.stats.set({ wins: 0, losses: 0, invalidKey: 100 });
    this.resultMessage.set('เลือก: ค้อน, กระดาษ หรือ กรรไกร!');
    this.playerChoiceDisplay.set('?');
    this.computerChoiceDisplay.set('?');
    this.playerChoiceClass.set('');
    this.computerChoiceClass.set('');
    this.resultClass.set('text-gray-800');
  }
}

