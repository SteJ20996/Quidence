(function (root) {
  'use strict';
  const M = typeof module === 'object' && module.exports ? require('./course-models.js') : root.QuidenceCourseModels;
  const fmt = n => Number(n.toFixed(3)).toString();
  // Shown numbers take a true minus sign and a rule is written as a book writes it (x = 4 − 3t); fmt stays for the
  // arrowheads' path data, which needs a hyphen-minus (review/minus-signs-20261216.md).
  const {num, terms} = M;
  function values(index, s) {
    if (index === 0) return {end: s.start + 4 * s.velocity, displacement: 4 * s.velocity, distance: 4 * Math.abs(s.velocity), acceleration: 0};
    if (index === 1) return {net: s.push - s.resistance, acceleration: (s.push - s.resistance) / s.mass};
    if (index === 2) {
      const energy = s.power * s.minutes * 60, useful = energy * s.efficiency / 100;
      return {energy, wattHours: energy / 3600, useful, other: energy - useful};
    }
    if (index === 3) return {wavelength: s.speed / s.frequency, period: 1 / s.frequency};
    throw Error('Unknown physics model');
  }
  function model(index, s) {
    const v = values(index, s);
    if (index === 0) return {
      graph: M.cartesian('Position at constant velocity', [{label: 'x = ' + terms([[s.start, ''], [s.velocity, 't']]), fn: t => s.start + s.velocity * t}], {xmin: 0, xmax: 4, ymin: -12, ymax: 24, yticks: [-12,-6,0,6,12,18,24], xlabel: 'Time (s)', ylabel: 'Position (m)', left: 90}),
      readout: 'At 4 s: position ' + num(v.end) + ' m · Displacement ' + num(v.displacement) + ' m · Distance ' + num(v.distance) + ' m',
      formula: 'x = x₀ + vt; constant velocity ' + num(s.velocity) + ' m/s gives a = 0 m/s².',
      note: 'A position–time graph, not a map of a hill. Only one constant-velocity segment is modeled.'
    };
    if (index === 1) {
      // A cart on hatched ground, with its horizontal forces drawn from the middle of its body, as physics books
      // draw them, at 13 units per N. Each force is named beside its arrow's end in two short lines, its name above
      // and its size below, so that a 12 N label still fits beside the arrow on a phone. The note under the cart is in
      // two lines, each of which fits the width at a phone's 12 px.
      const A = M.art, x = 260, y = 105, length = 13;
      const named = (end, direction, color, word, size) => {
        // A short arrow (1 N) gets a smaller head, so that some of its shaft still shows.
        const at = direction > 0 ? Math.max(end, 300) + 8 : Math.min(end, 220) - 8, anchor = direction > 0 ? 'start' : 'end', k = Math.min(1, Math.abs(end - x) / 24), hx = fmt(-direction * 11 * k), hy = fmt(7 * k);
        return '<path d="M' + x + ' ' + y + 'H' + end + 'M' + end + ' ' + y + 'l' + hx + ' -' + hy + 'M' + end + ' ' + y + 'l' + hx + ' ' + hy + '" fill="none" stroke="' + color + '" stroke-width="3.5" stroke-linecap="round"/>' +
          '<text x="' + at + '" y="' + (y - 5) + '" text-anchor="' + anchor + '" class="tick" fill="' + color + '">' + word + '</text><text x="' + at + '" y="' + (y + 17) + '" text-anchor="' + anchor + '" class="tick" fill="' + color + '">' + size + ' N</text>';
      };
      let body = A.scene(A.ground(70, 450, 141) + A.cart(x, 141, 76, 44, 10)) + '<text x="260" y="73" text-anchor="middle" class="tick">Cart, ' + s.mass + ' kg</text>';
      if (s.push) body += named(x + s.push * length, 1, '#087f76', 'applied', s.push);
      if (s.resistance) body += named(x - s.resistance * length, -1, '#a84324', 'opposing', s.resistance);
      body += '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="#263c5b"/><text x="260" y="182" text-anchor="middle" font-size="14" fill="#263c5b">East is positive.</text><text x="260" y="204" text-anchor="middle" font-size="14" fill="#263c5b">Vertical forces balance and are not drawn.</text>';
      return {
        graph: M.graphic('Horizontal forces on one cart', 'Horizontal forces only, drawn from the middle of the cart. Arrow lengths use the same scale: ' + s.push + ' N east and ' + s.resistance + ' N west. Vertical forces balance and are omitted.', body, {height: 220}),
        readout: 'Net force ' + num(v.net) + ' N · Acceleration ' + num(v.acceleration) + ' m/s²',
        formula: 'Fnet = ' + s.push + ' − ' + s.resistance + ' = ' + num(v.net) + ' N; a = Fnet/m.',
        note: 'Ideal independently controlled horizontal forces. The opposing force is specified, not automatically calculated as friction. East is positive; initial velocity is unspecified.'
      };
    }
    if (index === 2) return {
      graph: M.table('Energy balance for a converter', ['Quantity', 'Energy (J)'], [['Input', v.energy], ['Useful output', v.useful], ['Other output forms', v.other]], 'No stored-energy change. Input equals useful output plus other output forms.'),
      readout: 'Input ' + v.energy + ' J (' + fmt(v.wattHours) + ' Wh) · Useful ' + v.useful + ' J · Other ' + v.other + ' J',
      formula: 'E = P × (minutes × 60); useful output = efficiency × E.',
      note: 'Power and efficiency are constant in this example. “Other output” does not mean energy is destroyed.'
    };
    return {
      graph: M.cartesian('A spatial snapshot of an ideal transverse wave', [{label: 'Displacement at one instant', fn: x => Math.sin(2 * Math.PI * x / v.wavelength)}], {xmin: 0, xmax: 12, ymin: -1.5, ymax: 1.5, xlabel: 'Position along medium (m)', ylabel: 'Displacement (cm)', left: 90}),
      readout: 'Speed ' + s.speed + ' m/s · Frequency ' + s.frequency + ' Hz · Wavelength ' + fmt(v.wavelength) + ' m · Period ' + fmt(v.period) + ' s',
      formula: 'v = fλ; λ = v/f; T = 1/f.',
      note: 'Ideal nondispersive model; amplitude is 1 cm. Frequency is supplied by the source, not inferred from a single spatial snapshot. No trigonometry is needed to answer the questions.'
    };
  }
  const api = {model, values};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.QuidencePhysicsModels = api;
})(typeof window === 'undefined' ? globalThis : window);
