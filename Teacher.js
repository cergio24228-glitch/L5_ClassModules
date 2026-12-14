export class Teacher {
  constructor(name = 'Неизвестно', experience = 0, isFullTime = false) {
    this._name = name;
    this._experience = experience;
    this._isFullTime = isFullTime;
  }

  get name() {
    return this._name;
  }

  set name(value) {
    this._name = value;
  }

  get experience() {
    return this._experience;
  }

  set experience(value) {
    this._experience = value;
  }

  get isFullTime() {
    return this._isFullTime;
  }

  set isFullTime(value) {
    this._isFullTime = value;
  }

  #makeFullTime() {
    this._isFullTime = true;
  }

  show() {
    console.log({
      name: this._name,
      experience: this._experience,
      isFullTime: this._isFullTime,
    });
  }

  delete() {
    Object.keys(this).forEach((key) => {
      delete this[key];
    });
    Object.setPrototypeOf(this, null);
  }

  copy() {
    return this;
  }

  static clone(instance) {
    return new Teacher(instance.name, instance.experience, instance.isFullTime);
  }
}
