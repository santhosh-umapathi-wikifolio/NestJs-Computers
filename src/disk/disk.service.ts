import { Injectable } from '@nestjs/common';
import { PowerService } from 'src/power/power.service';

@Injectable()
export class DiskService {
    constructor(private readonly powerService: PowerService) { }

    readData(): string {
        const power = this.powerService.supplyPower(30);
        console.log('Reading data from Disk.');
        return `Disk data read successfully with power: ${power}`;
    }
}
