import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAnchor, MatIconButton } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { MatFormField, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { EcommerceStore } from '../../ecommerce-store';
import { SignInDialog } from '../sign-in-dialog/sign-in-dialog';
import { SignUpParams } from '../../models/user';

@Component({
  selector: 'app-sign-up-dialog',
  imports: [
    MatIconButton,
    MatIcon,
    MatDialogClose,
    MatFormField,
    MatSuffix,
    MatPrefix,
    MatAnchor,
    MatInputModule,
    ReactiveFormsModule,
  ],
  template: ` <div class="p-8 max-w-[400px] flex flex-col">
    <div class="flex justify-between">
      <div class="mb-4">
        <h2 class="text-xl font-medium mb-1">Sign Up</h2>
        <p class="text-small text-gray-500">Join us and start shopping today!</p>
      </div>
      <button tabindex="-1" matIconButton class="-mt-2 -mr-2" mat-dialog-close>
        <mat-icon>close</mat-icon>
      </button>
    </div>
    <form [formGroup]="signUpForm" (ngSubmit)="signUp()" class="mt-6 flex flex-col">
      <mat-form-field class="w-full mb-4">
        <input matInput formControlName="name" type="text" placeholder="Enter your name" />
        <mat-icon matPrefix>person</mat-icon>
      </mat-form-field>
      <mat-form-field class="w-full mb-4">
        <input matInput formControlName="email" type="email" placeholder="Enter your email" />
        <mat-icon matPrefix>email</mat-icon>
      </mat-form-field>
      <mat-form-field class="w-full mb-6">
        <input
          matInput
          formControlName="password"
          [type]="passwordVisible() ? 'text' : 'password'"
          placeholder="Enter your password"
        />
        <mat-icon matPrefix>lock</mat-icon>
        <button
          matSuffix
          matIconButton
          type="button"
          class="mr-2"
          (click)="passwordVisible.set(!passwordVisible())"
        >
          <mat-icon [fontIcon]="passwordVisible() ? 'visibility_0ff' : 'visibility'"></mat-icon>
        </button>
      </mat-form-field>
      <mat-form-field class="w-full mb-6">
        <input
          matInput
          formControlName="confirmPassword"
          [type]="passwordVisible() ? 'text' : 'password'"
          placeholder="Confirm your password"
        />
        <mat-icon matPrefix>lock</mat-icon>
        <button
          matSuffix
          matIconButton
          type="button"
          class="mr-2"
          (click)="passwordVisible.set(!passwordVisible())"
        >
          <mat-icon [fontIcon]="passwordVisible() ? 'visibility_0ff' : 'visibility'"></mat-icon>
        </button>
      </mat-form-field>
      <button type="submit" matButton="filled" class="w-full">
        <!-- {{ store.laoding() ? 'Creating Account...' : 'Create Account'}} -->
        Create Account
      </button>
    </form>
    <p class="text-sm text-gray-500 pt-2 text-center">
      Already have an account?
      <a class="text-blue-600 cursor-pointer" (click)="openSignInDialog()">Sign In</a>
    </p>
  </div>`,
  styles: ``,
})
export class SignUpDialog {
  fb = inject(NonNullableFormBuilder);
  store = inject(EcommerceStore);
  passwordVisible = signal(false);
  data = inject<{ checkout: boolean }>(MAT_DIALOG_DATA);
  dialagRef = inject(MatDialogRef); // dialogRef will be used to close the dialog
  matDialog = inject(MatDialog);

  signUpForm = this.fb.group({
    name: ['John Doe', Validators.required],
    email: ['johndoe@gmail.com', Validators.required],
    password: ['test123', Validators.required],
    confirmPassword: ['test123', Validators.required],
  });

  signUp() {
    if (!this.signUpForm.valid) {
      this.signUpForm.markAllAsTouched();
      return;
    }

    const { name, email, password } = this.signUpForm.value;

    this.store.signUp({
      name,
      email,
      password,
      checkout: this.data?.checkout,
      dialogId: this.dialagRef.id,
    } as SignUpParams);
  }

  openSignInDialog() {
    this.dialagRef.close();
    this.matDialog.open(SignInDialog, {
      disableClose: true,
      data: {
        checkout: this.data?.checkout,
      },
    });
  }
}
