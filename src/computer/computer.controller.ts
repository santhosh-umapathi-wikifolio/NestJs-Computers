import { Controller, Get } from '@nestjs/common';
import { CpuService } from 'src/cpu/cpu.service';
import { DiskService } from 'src/disk/disk.service';

@Controller('computer')
export class ComputerController {

    constructor(private readonly cpuService: CpuService,
        private readonly diskService: DiskService) { }

    @Get()
    run(): string {
        const cpuResult = this.cpuService.compute();
        const diskResult = this.diskService.readData();
        return `${cpuResult} | ${diskResult}`;
    }
}
