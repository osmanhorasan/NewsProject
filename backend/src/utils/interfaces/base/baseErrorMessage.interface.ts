
export default interface IErrorMessage {
    type: 'Warning' | 'Error' | 'Info',
    messages: string[]
}