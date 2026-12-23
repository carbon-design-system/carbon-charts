/*
Copyright IBM Corp. All Rights Reserved.
SPDX-License-Identifier: Apache-2.0
*/
import { afterEach, describe, expect, it } from 'vitest'
import { LollipopChart, ScatterChart } from '@/charts'
import { ScaleTypes } from '@/interfaces/enums'

afterEach(() => {
	document.body.replaceChildren()
})

describe.each([
	['scatter', ScatterChart, 'circle.dot'],
	['lollipop', LollipopChart, 'line.line']
])('%s chart', (_name, ChartClass, selector) => {
	it('keeps the elements of points within the same second when data changes', () => {
		const holder = document.createElement('div')
		document.body.append(holder)
		const start = new Date(2026, 0, 1).getTime()
		const points = (count: number) =>
			Array.from({ length: count }, (_, i) => ({
				group: 'Data',
				date: new Date(start + i * 100),
				value: i
			}))
		const chart = new ChartClass(holder, {
			data: points(3),
			options: {
				animations: false,
				resizable: false,
				height: '400px',
				width: '400px',
				axes: {
					bottom: { mapsTo: 'date', scaleType: ScaleTypes.TIME },
					left: { mapsTo: 'value', scaleType: ScaleTypes.LINEAR }
				}
			}
		})
		const before = [...holder.querySelectorAll(selector)]
		expect(before).toHaveLength(3)

		chart.model.setData(points(4))

		const after = [...holder.querySelectorAll(selector)]
		expect(after).toHaveLength(4)
		expect(before.every(element => after.includes(element))).toBe(true)
	})
})
