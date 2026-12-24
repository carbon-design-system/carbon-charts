/*
Copyright IBM Corp. All Rights Reserved.
SPDX-License-Identifier: Apache-2.0
*/
import { afterEach, describe, expect, it } from 'vitest'
import ResizeObserver from 'resize-observer-polyfill'
import { BoxplotChart } from '@/charts/boxplot'
import { ScaleTypes } from '@/interfaces/enums'

global.ResizeObserver = ResizeObserver

describe('boxplot table', () => {
	let chart: BoxplotChart

	afterEach(() => {
		chart.destroy()
	})

	it('shows the formatted interquartile range', () => {
		const holder = document.createElement('div')
		document.body.appendChild(holder)
		chart = new BoxplotChart(holder, {
			data: [1000, 3000, 4000, 5000, 6000, 7000, 9000].map(value => ({ group: 'A', value })),
			options: {
				axes: {
					left: { mapsTo: 'group', scaleType: ScaleTypes.LABELS },
					bottom: { mapsTo: 'value' }
				}
			}
		})

		const [headers, row] = chart.model.getTabularDataArray() as unknown as string[][]

		expect(row[headers.indexOf('IQR')]).toBe('3,000')
	})
})
