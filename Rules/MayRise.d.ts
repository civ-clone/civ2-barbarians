import City from '@civ-clone/core-city/City';
import Rule from '@civ-clone/core-rule/Rule';
/**
 * Whether a city no person plays may have an uprising near it, as a person's may: any rule that says yes is enough
 *  (`lib/uprising`'s `uprisingCity`). In Civilization II only a person's may, so this package registers none;
 *  `civ2-enhanced` does.
 */
export declare class MayRise extends Rule<[City], boolean> {}
export default MayRise;
