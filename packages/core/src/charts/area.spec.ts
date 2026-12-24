/*
Copyright IBM Corp. All Rights Reserved.
SPDX-License-Identifier: Apache-2.0
*/
import { afterEach, describe, expect, it } from 'vitest'
import ResizeObserver from 'resize-observer-polyfill'
import { ScaleTypes } from '@/interfaces/enums'
import { AreaChart } from './area'

global.ResizeObserver = ResizeObserver

describe('area chart with a gradient', () => {
	let holder: HTMLDivElement

	afterEach(() => {
		holder.remove()
	})

	it.each(['Paint', 'Paint / output (%)', 'Paint line output'])(
		'fills the area of the group "%s" with the gradient',
		group => {
			holder = document.createElement('div')
			document.body.appendChild(holder)
			new AreaChart(holder, {
				data: [1, 2, 3].map(day => ({ group, date: new Date(2026, 0, day), value: day * 10 })),
				options: {
					color: { gradient: { enabled: true } },
					axes: {
						left: { mapsTo: 'value' },
						bottom: { mapsTo: 'date', scaleType: ScaleTypes.TIME }
					}
				}
			})

			const gradient = holder.querySelector('linearGradient')!
			const area = holder.querySelector<SVGPathElement>('path.area')!

			expect(gradient.id).toMatch(/^[\w-]+$/)
			expect(area.style.fill).toContain(`#${gradient.id}`)
		}
	)
})
