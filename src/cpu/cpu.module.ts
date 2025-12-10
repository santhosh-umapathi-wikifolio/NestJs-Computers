import { Module } from '@nestjs/common';
import { CpuService } from './cpu.service';
import { PowerService } from 'src/power/power.service';
import { PowerModule } from 'src/power/power.module';

@Module({
  providers: [CpuService],
  imports: [PowerModule],
  exports: [CpuService],
})
export class CpuModule { }
