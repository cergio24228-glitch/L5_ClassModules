import { Teacher } from './Teacher.js';

export class Professor extends Teacher {
  constructor(name = 'Неизвестно', experience = 0, isFullTime = false, hasPhD = false) {
    super(name, experience, isFullTime);
    this._hasPhD = hasPhD;
  }

  get hasPhD() {
    return this._hasPhD;
  }

  set hasPhD(value) {
    this._hasPhD = value;
  }

  show() {
    console.log({
      name: this._name,
      experience: this._experience,
      isFullTime: this._isFullTime,
      hasPhD: this._hasPhD,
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
    return new Professor(
      instance.name,
      instance.experience,
      instance.isFullTime,
      instance.hasPhD
    );
  }
}
