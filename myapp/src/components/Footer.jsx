function Footer() {
    return (
        <footer className="flex flex-col gap-4 border-t border-t-gray-50 py-5 px-5 lg:px-40 lg:py-10 lg:flex-row lg:justify-between ">
            <p>&copy;Copyright 2023 NearMe Powered By Stormcell</p>

            <ul className="flex gap-4 flex-col lg:flex-row lg:gap-10 lg:list-disc text-gray-500">
                <li>About</li>
                <li>Terms & Conditions</li>
                <li>Privacy Policy</li>
                <li>Contact</li>
            </ul>

        </footer>
    )
}

export default Footer
