import { Component, inject, ChangeDetectionStrategy } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { DeleteDialogData } from "@models/language.model";

@Component({
    selector: "app-delete-language",
    templateUrl: "./delete-language.component.html",
    styleUrl: "./delete-language.component.scss",
    // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class DeleteLanguageComponent {
  private _: MatDialogRef<DeleteLanguageComponent> = inject(MatDialogRef<DeleteLanguageComponent>);
  public data: DeleteDialogData = inject(MAT_DIALOG_DATA);
}
