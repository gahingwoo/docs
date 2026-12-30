import React from 'react';
import Orig from '@theme-original/MDXComponents';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import DocCardList from '@theme/DocCardList';
import names from '../stubs.json';
const Stub = (p) => <div>{typeof p.children === 'function' ? null : p.children}</div>;
const stubs = Object.fromEntries(names.map((n) => [n, Stub]));
export default { ...stubs, ...Orig, Tabs, TabItem, DocCardList };
