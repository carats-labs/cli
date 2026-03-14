#!/usr/bin/env node

import { Command } from 'commander';
import pc from 'picocolors';

const program = new Command();

program
  .name('carats')
  .description('Carats Framework CLI - Advanced Frontend Development')
  .version('0.0.1');

program
  .action(() => {
    console.log('\n' + pc.cyan(pc.bold(' ✨ Carats Framework CLI ')) + '\n');
    console.log(pc.yellow('  Status: ') + pc.white('Coming Soon...'));
    console.log(pc.yellow('  Website: ') + pc.underline(pc.blue('https://carats.dev')));
    console.log(pc.yellow('  GitHub: ') + pc.blue('https://github.com/carats-labs'));
    console.log('\n' + pc.dim('  Stay tuned for the advanced frontend experience.') + '\n');
  });

program
  .command('init')
  .description('Initialize a new Carats project (Coming Soon)')
  .action(() => {
    console.log(pc.magenta('🚀 Initialization feature is under development. Check back soon!'));
  });

program.parse();