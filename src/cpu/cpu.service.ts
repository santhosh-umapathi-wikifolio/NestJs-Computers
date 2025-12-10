import { Injectable } from '@nestjs/common';
import { PowerService } from 'src/power/power.service';

@Injectable()
export class CpuService {
    constructor(private powerService: PowerService) { }

    compute(): string {
        const results = this.powerService.supplyPower(65);
        console.log('Computing tasks using CPU.');
        return `CPU computed with power: ${results}`;
    }
}
