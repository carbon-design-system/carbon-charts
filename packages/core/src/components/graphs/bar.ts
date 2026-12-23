// Internal Imports
import { Component } from '@/components/component'
import { DOMUtils } from '@/services/essentials/dom-utils'
import { getProperty } from '@/tools'

export class Bar extends Component {
	// Gets the correct width for bars based on options & configurations
	protected getBarWidth() {
		const options = this.getOptions()
		if (options.bars.width) {
			return options.bars.width
		}

		const numberOfDatapoints = this.model.getDisplayData().length
		const mainXScale = this.services.cartesianScales.getMainXScale()
		const chartWidth = DOMUtils.getSVGElementSize((this as any).parent, {
			useAttrs: true
		}).width

		if (!(mainXScale as any).step) {
			const spacingFactor = getProperty(options, 'bars', 'spacingFactor')

			return Math.min(options.bars.maxWidth, (chartWidth * spacingFactor) / numberOfDatapoints)
		}

		return Math.min(options.bars.maxWidth, (mainXScale as any).step() / 2)
	}

	protected getBarBounds(position: number, width: number) {
		const x0 = position - width / 2
		const x1 = x0 + width
		const zoomDomain = this.model.get('zoomDomain')
		if (zoomDomain === undefined || this.model.getDisplayData().length <= 1) {
			return { x0, x1 }
		}

		const domainScale = this.services.cartesianScales.getDomainScale()
		const start = domainScale(zoomDomain[0])
		const end = domainScale(zoomDomain[1])
		const min = Math.min(start, end)
		const max = Math.max(start, end)

		// A bar belongs to the range by its center. Clip only the part beyond the plot.
		if (position < min || position > max) {
			return
		}

		return { x0: Math.max(x0, min), x1: Math.min(x1, max) }
	}
}
