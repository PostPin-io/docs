import type {ProgramId} from '../Downloads/products';

// Short labels for the table, full labels for each editor's guide.
export const features = [
  {id: 'upload', short: 'Render & upload', label: 'Render & Upload'},
  {id: 'disk', short: 'Extra render to disk', label: 'Additional render to disk with a preset'},
  {id: 'sync', short: 'Two-way marker sync', label: 'Two-way marker sync'},
  {id: 'ranges', short: 'Range markers', label: 'Markers with a duration'},
  {id: 'clips', short: 'Timeline clips', label: 'Clips or layers in the review timeline'},
  {id: 'encoding', short: 'Local encoding', label: 'Encode streaming versions locally'},
  {id: 'ameReview', short: 'AME review', label: 'Render the review with Adobe Media Encoder'},
  {id: 'ameDisk', short: 'AME disk render', label: 'Render to disk with an Adobe Media Encoder preset (.epr)'},
] as const;

// Switch 'dev' to true when source.json includes the corresponding change.
export type Availability = boolean | 'dev';
type Support = Record<(typeof features)[number]['id'], Availability>;

const shared = {upload: true, sync: true, ameReview: false, ameDisk: false};
const adobe = {...shared, ameReview: true, ameDisk: 'dev'} as const;

// Each editor needs an entry, including those that share PostPin Desktop.
export const support: Record<ProgramId, Support> = {
  resolve:      {...shared, disk: true,  ranges: true,  clips: true,  encoding: true},
  baselight:    {...shared, disk: false, ranges: false, clips: true,  encoding: true},
  premiere:     {...adobe,  disk: 'dev', ranges: true,  clips: true,  encoding: true},
  aftereffects: {...adobe,  disk: true,  ranges: true,  clips: true,  encoding: false},
  effectcraft:  {...shared, disk: true,  ranges: true,  clips: true,  encoding: true},
  filmcraft:    {...shared, disk: false, ranges: true,  clips: true,  encoding: true},
  protools:     {...shared, disk: false, ranges: true,  clips: false, encoding: true},
  reaper:       {...shared, disk: false, ranges: true,  clips: true,  encoding: true},
  soundcraft:   {...shared, disk: false, ranges: true,  clips: true,  encoding: true},
};
