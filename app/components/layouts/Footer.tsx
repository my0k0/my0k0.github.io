import * as userData from '~/content/data/user.json'
import * as siteData from '~/content/data/site.json'
import { Link } from 'react-router'

export function Footer() {
  return (
    <div className="flex items-center justify-between w-full max-w-6xl mx-auto px-16 py-8 border-t-2 border-outline-variant flex-wrap gap-2">
      <h3 className="text-2xl m-0 sm:text-headline-md font-bold text-on-background tracking-wider">
        {userData.name}
      </h3>
      <p className='text-body-md text-on-surface-variant'>
        © 2026 Developer Portfolio. Built with intentionality.
      </p>

      <div className="flex gap-6 items-center">
        {Object.keys(siteData.socialPlatforms).map((key) => {
          const platform = siteData.socialPlatforms[key as keyof typeof siteData.socialPlatforms]

          return (
            <Link to={`${platform.baseUrl}/${platform.username}`} key={key} rel='noopener noreferrer' target='_blank' className='capitalize text-base hover:text-primary hover:underline'>
              {key}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
