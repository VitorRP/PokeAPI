export class Pokemon {
  constructor(
    private _id: number,
    private _name: string,
    private _height: number,
    private _weight: number,
    private _types: string[],
    private _health: number,
    private _attack: number,
  ) {}

  get id(): number {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get height(): number {
    return this._height;
  }

  get weight(): number {
    return this._weight;
  }

  get types(): string[] {
    return this._types;
  }

  get health(): number {
    return this._health;
  }

  get attack(): number {
    return this._attack;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      height: this.height,
      weight: this.weight,
      types: this.types,
      health: this.health,
      attack: this.attack,
    };
  }
}
