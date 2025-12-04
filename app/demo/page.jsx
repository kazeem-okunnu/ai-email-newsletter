
import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function page() {
  return (
    <div className='px-10 md:px-28 lg:px-44 xl:px-56 flex flex-col justify-center items-center mt-24'>
        <h2 className='font-extrabold text-5xl text-center'>Try Our <span className='text-blue-500'>Demo</span></h2>
        <p className='text-center mt-4'>Create professional email templates in minutes with our AI-powered builder. Simply input your preferences, and our tool will generate custom designs and content that align with your brand. No design skills needed—save time and enhance your email marketing today!</p>

        <Card className="w-full mt-11">
            <CardHeader>
                <CardTitle>Create your newsletter</CardTitle>
                <CardDescription>Enter the details to generate your newsletter</CardDescription>
            </CardHeader>
            <CardContent>
                <div className='flex flex-col gap-5'>
                    <div>
                        <p className='font-semibold'>Newsletter Title</p>
                        <Input placeholder="Enter title for your newsletter"/>
                    </div>
                    <div>
                        <p className='font-semibold'>Key points</p>
                        <Input placeholder="What are the key points to include"/>
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button>Generate</Button>
            </CardFooter>
        </Card>

    </div>
  )
}
