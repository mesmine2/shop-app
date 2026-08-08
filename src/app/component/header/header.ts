import { Component, input } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header {
   isOuvert = false;

  toggleMenu() {
    this.isOuvert = !this.isOuvert;
  }
  ismobile=window.innerWidth<900;
  activeLink='Home';

  setActive(link:string){
    this.activeLink=link;
    this.isOuvert=false;
  }

  links = [
    { label: 'Home', id: 'Home' },
    { label: 'Products', id: 'Products' },
    { label: 'Blog', id: 'Blog'},
    { label: 'Contact', id: 'Contact'},
  ]; //liste des liens

  favoritesCount= input(0);
}
