/*
Copyright IBM Corp. All Rights Reserved.
SPDX-License-Identifier: Apache-2.0
*/
import { afterEach, describe, expect, it } from 'vitest'
import ResizeObserver from 'resize-observer-polyfill'
import type { BoxplotChartModel } from '@/model/boxplot'
import { ScaleTypes } from '@/interfaces/enums'
import { BoxplotChart } from './boxplot'

global.ResizeObserver = ResizeObserver

describe('boxplot whiskers', () => {
	let chart: BoxplotChart

	const getWhiskers = (values: number[]) => {
		const holder = document.createElement('div')
		document.body.appendChild(holder)
		chart = new BoxplotChart(holder, {
			data: values.map(value => ({ group: 'A', value })),
			options: {
				axes: {
					left: { mapsTo: 'group', scaleType: ScaleTypes.LABELS },
					bottom: { mapsTo: 'value' }
				}
			}
		})

		return (chart.model as BoxplotChartModel).getBoxplotData()[0].whiskers
	}

	afterEach(() => {
		chart.destroy()
	})

	it('starts at 0 when that is the lowest normal value', () => {
		expect(getWhiskers([0, 2, 3, 4, 5, 6, 8])).toEqual({ min: 0, max: 8 })
	})

	it('ends at 0 when that is the highest normal value', () => {
		expect(getWhiskers([-8, -6, -5, -4, -3, -2, 0])).toEqual({ min: -8, max: 0 })
	})
})
