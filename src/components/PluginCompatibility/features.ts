import type {ProgramId} from '../Downloads/products';

// Short labels for the table, full labels for each editor's guide.
export const features = [
  {id: 'upload', short: 'Render & upload', label: 'Render & Upload'},
  {id: 'disk', short: 'Extra render to disk', label: 'Additional render to disk with a preset'},
  {id: 'range', short: 'Range render', label: 'Render a range from In/Out points or timecodes'},
  {id: 'sync', short: 'Two-way marker sync', label: 'Two-way marker sync'},
  {id: 'ranges', short: 'Range markers', label: 'Markers with a duration'},
  {id: 'seek', short: 'Jump to marker', label: 'Click a marker to move the playhead'},
  {id: 'clips', short: 'Timeline clips', label: 'Clips or layers in the review timeline'},
  {id: 'encoding', short: 'Local encoding', label: 'Encode streaming versions locally'},
] as const;

type Support = Record<(typeof features)[number]['id'], boolean>;

const shared = {upload: true, sync: true};

// Each editor needs an entry, including those that share PostPin Desktop.
export const support: Record<ProgramId, Support> = {
  resolve:      {...shared, disk: true,  range: true,  ranges: true,  seek: true,  clips: true,  encoding: true},
  baselight:    {...shared, disk: false, range: true,  ranges: false, seek: true,  clips: true,  encoding: true},
  premiere:     {...shared, disk: false, range: true,  ranges: true,  seek: true,  clips: true,  encoding: true},
  aftereffects: {...shared, disk: true,  range: true,  ranges: true,  seek: true,  clips: true,  encoding: false},
  effectcraft:  {...shared, disk: true,  range: false, ranges: true,  seek: false, clips: true,  encoding: true},
  filmcraft:    {...shared, disk: false, range: false, ranges: true,  seek: false, clips: true,  encoding: true},
  protools:     {...shared, disk: false, range: false, ranges: true,  seek: true,  clips: false, encoding: true},
  reaper:       {...shared, disk: false, range: true,  ranges: true,  seek: true,  clips: true,  encoding: true},
  soundcraft:   {...shared, disk: false, range: false, ranges: true,  seek: false, clips: true,  encoding: true},
};
