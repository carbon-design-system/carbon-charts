/*
Copyright IBM Corp. All Rights Reserved.
SPDX-License-Identifier: Apache-2.0
*/
import { afterEach, describe, expect, it, vi } from 'vitest'
import ResizeObserver from 'resize-observer-polyfill'
import { LineChart } from '@/charts/line'
import { ScatterChart } from '@/charts/scatter'
import { ScaleTypes } from '@/interfaces/enums'

global.ResizeObserver = ResizeObserver

describe('dual axes with linear scales and domains', () => {
	let chart: LineChart | ScatterChart

	const createHolder = () => document.body.appendChild(document.createElement('div'))

	afterEach(() => {
		chart.destroy()
	})

	it('keeps the rows that only have the field of their own axis', () => {
		const data = ['Q1', 'Q2'].flatMap(key => [
			{ group: 'Output', key, parts: 50 },
			{ group: 'Efficiency', key, rate: 80 }
		])
		chart = new LineChart(createHolder(), {
			data: [...data, { group: 'Output', key: 'Q3', parts: 150 }],
			options: {
				axes: {
					left: { mapsTo: 'parts', scaleType: ScaleTypes.LINEAR, domain: [0, 100] },
					right: {
						mapsTo: 'rate',
						scaleType: ScaleTypes.LINEAR,
						domain: [0, 100],
						correspondingDatasets: ['Efficiency']
					},
					bottom: { mapsTo: 'key', scaleType: ScaleTypes.LABELS }
				}
			}
		})

		// The row outside the domain is still removed
		expect(chart.model.getDisplayData()).toEqual(data)
	})

	it('exports a dash for the domain axis that a row does not use', () => {
		chart = new ScatterChart(createHolder(), {
			data: [
				{ group: 'A', x: 1, value: 5 },
				{ group: 'B', x2: 2, value: 6 }
			],
			options: {
				axes: {
					left: { mapsTo: 'value' },
					bottom: { mapsTo: 'x', scaleType: ScaleTypes.LINEAR, domain: [0, 5] },
					top: {
						mapsTo: 'x2',
						scaleType: ScaleTypes.LINEAR,
						domain: [0, 5],
						correspondingDatasets: ['B']
					}
				}
			}
		})
		const downloadCSV = vi.spyOn(chart.services.files!, 'downloadCSV').mockImplementation(vi.fn())

		chart.model.exportToCSV()

		expect(String(downloadCSV.mock.calls[0][0]).split('\n').slice(1)).toEqual([
			'"A","1","5","–"',
			'"B","–","6","2"'
		])
	})
})
