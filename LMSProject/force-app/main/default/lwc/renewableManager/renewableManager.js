import { LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class RenewalManager extends LightningElement {
    @track purchasedSeats = 100;
    @track consumedSeats = 85;

    handleRefresh() {
        const event = new ShowToastEvent({
            title: 'Success',
            message: 'LMS Usage and Renewal Risk data updated fresh!',
            variant: 'success',
        });
        this.dispatchEvent(event);
    }
}