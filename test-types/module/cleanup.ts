import {expectType} from 'tsd';

import type {ExecutionContext, TestFn} from '../../entrypoints/main.js';
import test from '../../entrypoints/main.js';

type Context = {
	fixture: string;
};

const typedTest = test as TestFn<Context>;

typedTest.cleanup(t => {
	expectType<ExecutionContext<Context>>(t);
});

typedTest.cleanup('cleanup', t => {
	expectType<ExecutionContext<Context>>(t);
});

typedTest.cleanupEach(t => {
	expectType<ExecutionContext<Context>>(t);
});

typedTest.cleanupEach('cleanup each', t => {
	expectType<ExecutionContext<Context>>(t);
});

typedTest.cleanup.skip(t => {
	expectType<ExecutionContext<Context>>(t);
});

typedTest.serial.cleanup(t => {
	expectType<ExecutionContext<Context>>(t);
});

typedTest.serial.cleanupEach(t => {
	expectType<ExecutionContext<Context>>(t);
});
