export class Helmet {
    constructor(public name: string, public defence: number, public weight: number) {}
    
    
    describe(): string {
    return `${this.name} — def:${this.defence} w:${this.weight}`;
    }
    }