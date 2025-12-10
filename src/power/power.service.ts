import { Injectable } from '@nestjs/common';

@Injectable()
export class PowerService {
    supplyPower(watts: number): string {
        console.log('Power supplied to the computer components with ' + watts + ' watts.')
        return 'Power supplied to the computer components with ' + watts + ' watts.';
    }
}
